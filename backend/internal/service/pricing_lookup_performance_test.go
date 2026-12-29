package service

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"testing"

	"github.com/Wei-Shaw/sub2api/internal/config"
	"github.com/stretchr/testify/require"
)

func loadLookupCatalog(t testing.TB, svc *PricingService, count int, price float64) {
	t.Helper()
	models := make(map[string]map[string]float64, count)
	for i := range count {
		models[fmt.Sprintf("service-model-%d-20250101", i)] = map[string]float64{"input_cost_per_token": price}
	}
	data, err := json.Marshal(models)
	require.NoError(t, err)
	path := filepath.Join(t.TempDir(), "prices.json")
	require.NoError(t, os.WriteFile(path, data, 0600))
	require.NoError(t, svc.loadPricingData(path))
}

func TestPricingLookupReloadAndMiss(t *testing.T) {
	svc := NewPricingService(&config.Config{}, nil)
	loadLookupCatalog(t, svc, 256, 0.5)
	require.Equal(t, 0.5, svc.GetIdentifiedModelPricing("service-model-1-20260101").InputCostPerToken)
	require.Equal(t, 0.5, svc.GetModelPricing("service-model-2-20250101").InputCostPerToken)

	loadLookupCatalog(t, svc, 128, 0.25)
	require.Equal(t, 0.25, svc.GetModelPricing("service-model-1-20260101").InputCostPerToken)
	require.Nil(t, svc.GetIdentifiedModelPricing("service-model-200-20260101"))
	allocs := testing.AllocsPerRun(10, func() {
		if svc.GetIdentifiedModelPricing("unknown-catalog-entry") != nil {
			t.Fatal("unexpected price for missing model")
		}
	})
	if allocs >= 64 {
		t.Fatalf("lookup miss allocated %.0f objects for a 128-entry catalog", allocs)
	}
}

func BenchmarkPricingCatalogLookup(b *testing.B) {
	for _, count := range []int{200, 2000} {
		svc := NewPricingService(&config.Config{}, nil)
		loadLookupCatalog(b, svc, count, 0.25)
		for _, tc := range []struct{ name, model string }{
			{"exact", "service-model-1-20250101"},
			{"dated", "service-model-1-20260101"},
			{"miss", "unknown-catalog-entry"},
		} {
			b.Run(fmt.Sprintf("%s/%d", tc.name, count), func(b *testing.B) {
				b.ReportAllocs()
				for b.Loop() {
					if (svc.GetIdentifiedModelPricing(tc.model) == nil) != (tc.name == "miss") {
						b.Fatal("incorrect catalog lookup")
					}
				}
			})
		}
	}
}
