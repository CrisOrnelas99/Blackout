package main

import (
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestAPIListenAddress(t *testing.T) {
	tests := []struct {
		name    string
		address string
		want    string
	}{
		{name: "defaults to loopback", want: "127.0.0.1:8080"},
		{name: "uses configured address", address: "0.0.0.0:8080", want: "0.0.0.0:8080"},
	}

	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			t.Setenv("API_LISTEN_ADDRESS", test.address)
			if got := apiListenAddress(); got != test.want {
				t.Fatalf("apiListenAddress() = %q, want %q", got, test.want)
			}
		})
	}
}

func TestHealthEndpoints(t *testing.T) {
	tests := []struct {
		name string
		path string
	}{
		{name: "liveness", path: "/health/live"},
		{name: "readiness", path: "/health/ready"},
	}

	router := newRouter()
	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			request := httptest.NewRequest(http.MethodGet, test.path, nil)
			response := httptest.NewRecorder()

			router.ServeHTTP(response, request)

			if response.Code != http.StatusOK {
				t.Fatalf("status = %d, want %d", response.Code, http.StatusOK)
			}
		})
	}
}

func TestApplicationRoutesAreNotExposed(t *testing.T) {
	request := httptest.NewRequest(http.MethodGet, "/api/projects", nil)
	response := httptest.NewRecorder()

	newRouter().ServeHTTP(response, request)

	if response.Code != http.StatusNotFound {
		t.Fatalf("status = %d, want %d", response.Code, http.StatusNotFound)
	}
}
