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

func TestAPIHealthcheckAddress(t *testing.T) {
	tests := []struct {
		name        string
		bindAddress string
		want        string
		wantErr     bool
	}{
		{name: "preserves loopback and default port", bindAddress: "127.0.0.1:8080", want: "127.0.0.1:8080"},
		{name: "preserves configured port for IPv4 wildcard", bindAddress: "0.0.0.0:9090", want: "127.0.0.1:9090"},
		{name: "maps empty host to IPv4 loopback", bindAddress: ":8080", want: "127.0.0.1:8080"},
		{name: "maps IPv6 wildcard to IPv6 loopback", bindAddress: "[::]:8080", want: "[::1]:8080"},
		{name: "rejects malformed bind address", bindAddress: "invalid-address", wantErr: true},
	}

	for _, test := range tests {
		t.Run(test.name, func(t *testing.T) {
			got, err := apiHealthcheckAddress(test.bindAddress)
			if (err != nil) != test.wantErr {
				t.Fatalf("apiHealthcheckAddress() error = %v, wantErr %t", err, test.wantErr)
			}
			if err == nil && got != test.want {
				t.Fatalf("apiHealthcheckAddress() = %q, want %q", got, test.want)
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
