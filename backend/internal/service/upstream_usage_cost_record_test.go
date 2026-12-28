//go:build unit

package service

import (
	"context"
	"testing"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/pkg/usagestats"
	"github.com/stretchr/testify/require"
)

func TestRecordUsageFreezesDeclaredRate(t *testing.T) {
	at := time.Date(2026, 9, 5, 4, 0, 0, 0, time.UTC)
	received, fresh := at.Add(-time.Minute), at.Add(time.Minute)
	local := 1.0
	account := &Account{ID: 3000, Platform: PlatformOpenAI, Type: AccountTypeAPIKey, RateMultiplier: &local, Extra: map[string]any{
		UpstreamBillingRateSyncEnabledExtraKey: false,
		UpstreamBillingProbeExtraKey:           &UpstreamBillingProbeSnapshot{Status: UpstreamBillingProbeStatusOK, ReceivedAt: &received, FreshUntil: &fresh, Data: map[string]any{"billing_scope": "token", "resolved_rate_multiplier": 0.22, "peak_rate_enabled": false}},
	}}
	for _, platform := range []string{PlatformOpenAI, PlatformAnthropic} {
		t.Run(platform, func(t *testing.T) {
			account.Platform = platform
			repo := &openAIRecordUsageLogRepoStub{inserted: true}
			userRepo := &openAIRecordUsageUserRepoStub{}
			groupID := int64(1001)
			key := &APIKey{ID: 1000, GroupID: &groupID, Group: &Group{RateMultiplier: 0.39}}
			var err error
			if platform == PlatformOpenAI {
				svc := newOpenAIRecordUsageServiceForTest(repo, userRepo, &openAIRecordUsageSubRepoStub{}, nil)
				err = svc.RecordUsage(context.Background(), &OpenAIRecordUsageInput{PricingAt: at, Result: &OpenAIForwardResult{RequestID: "declared-openai", Model: "gpt-5.1", Usage: OpenAIUsage{InputTokens: 1000, OutputTokens: 100}, Duration: time.Second}, APIKey: key, User: &User{ID: 2000}, Account: account})
			} else {
				svc := newGatewayRecordUsageServiceForTest(repo, userRepo, &openAIRecordUsageSubRepoStub{})
				err = svc.RecordUsage(context.Background(), &RecordUsageInput{PricingAt: at, Result: &ForwardResult{RequestID: "declared-anthropic", Model: "claude-sonnet-4", Usage: ClaudeUsage{InputTokens: 1000, OutputTokens: 100}, Duration: time.Second}, APIKey: key, User: &User{ID: 2000}, Account: account})
			}
			require.NoError(t, err)
			require.NotNil(t, repo.lastLog)
			require.NotNil(t, repo.lastLog.UpstreamRateMultiplier)
			require.Equal(t, 0.22, *repo.lastLog.UpstreamRateMultiplier)
			require.Equal(t, 1.0, *repo.lastLog.AccountRateMultiplier, "preserve local accounting metadata")
			require.InDelta(t, repo.lastLog.TotalCost*0.39, repo.lastLog.ActualCost, 1e-12, "customer debits stay unchanged")
			replacement := 8.0
			account.RateMultiplier = &replacement
			require.Equal(t, 0.22, *repo.lastLog.UpstreamRateMultiplier, "stored declaration is not a live pointer")
			account.RateMultiplier = &local
		})
	}
}

func TestSearchSurchargeRequiresSeparateCostEvidence(t *testing.T) {
	at := time.Date(2026, 12, 28, 4, 0, 0, 0, time.UTC)
	before := at.Add(-time.Minute)
	for _, platform := range []string{PlatformGemini, PlatformOpenAI} {
		for _, price := range []float64{0, 10} {
			name := "free"
			if price > 0 {
				name = "charged"
			}
			t.Run(platform+"/"+name, func(t *testing.T) {
				account := &Account{ID: 30, Platform: platform, Type: AccountTypeAPIKey, Extra: map[string]any{
					UpstreamBillingProbeExtraKey: &UpstreamBillingProbeSnapshot{
						Status: UpstreamBillingProbeStatusOK, ReceivedAt: &before,
						Data: map[string]any{"billing_scope": "token", "resolved_rate_multiplier": 0.22, "peak_rate_enabled": false},
					},
				}}
				logs := &openAIRecordUsageLogRepoStub{inserted: true}
				users := &openAIRecordUsageUserRepoStub{}
				groupID := int64(10)
				key := &APIKey{ID: 11, GroupID: &groupID, Group: &Group{
					ID: groupID, Platform: platform, RateMultiplier: 2, SearchPricePer1k: &price,
				}}
				user := &User{ID: 20}
				if platform == PlatformGemini {
					svc := newGatewayRecordUsageServiceForTest(logs, users, &openAIRecordUsageSubRepoStub{})
					key.Group.ModelPricing = []ChannelModelPricing{{
						Models: []string{"gemini-3-flash-preview"}, BillingMode: BillingModeToken,
						InputPrice: testPtrFloat64(3e-6), OutputPrice: testPtrFloat64(15e-6),
					}}
					svc.resolver = NewModelPricingResolver(nil, svc.billingService)
					require.NoError(t, svc.RecordUsage(context.Background(), &RecordUsageInput{
						PricingAt: at, APIKey: key, Account: account, User: user,
						Result: &ForwardResult{RequestID: "mixed-gemini", Model: "gemini-3-flash-preview",
							Usage: ClaudeUsage{InputTokens: 1000, OutputTokens: 500}, geminiGroundingQueryCount: 3},
					}))
				} else {
					svc := newOpenAIRecordUsageServiceForTest(logs, users, &openAIRecordUsageSubRepoStub{}, nil)
					require.NoError(t, svc.RecordUsage(context.Background(), &OpenAIRecordUsageInput{
						PricingAt: at, APIKey: key, Account: account, User: user,
						Result: &OpenAIForwardResult{RequestID: "mixed-openai", Model: "claude-sonnet-4",
							Usage: OpenAIUsage{InputTokens: 1000, OutputTokens: 500}, SearchCount: 3},
					}))
				}
				log := logs.lastLog
				require.NotNil(t, log)
				require.NotNil(t, log.BillingMode)
				require.InDelta(t, 0.0105+3*price/1000, log.TotalCost, 1e-12)
				require.InDelta(t, log.TotalCost*2, log.ActualCost, 1e-12)
				require.InDelta(t, log.ActualCost, users.lastAmount, 1e-12)
				if price == 0 {
					require.Equal(t, "token", *log.BillingMode)
					require.NotNil(t, log.UpstreamRateMultiplier)
					require.Equal(t, 0.22, *log.UpstreamRateMultiplier)
				} else {
					require.Equal(t, "token_search", *log.BillingMode)
					require.Nil(t, log.UpstreamRateMultiplier)
					amount, status := usagestats.ResolveAccountCost(log.TotalCost, log.AccountStatsCost, log.UpstreamRateMultiplier, log.BillingMode)
					require.Nil(t, amount)
					require.Equal(t, usagestats.AccountCostUnsupportedBillingScope, status)
				}
			})
		}
	}
}
