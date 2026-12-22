// Package main starts the health-only Core Service and its container health check.
package main

import (
	"fmt"
	"log/slog"
	"net"
	"net/http"
	"os"
	"time"

	"github.com/gin-gonic/gin"
)

// main runs the API server or its container health check.
func main() {
	if len(os.Args) == 2 && os.Args[1] == "healthcheck" {
		if err := checkHealth(); err != nil {
			slog.Error("API health check failed", "error", err)
			os.Exit(1)
		}
		return
	}
	if len(os.Args) > 1 {
		slog.Error("Unsupported API command", "command", os.Args[1])
		os.Exit(2)
	}

	if err := newRouter().Run(apiListenAddress()); err != nil {
		slog.Error("API server stopped", "error", err)
		os.Exit(1)
	}
}

// apiListenAddress returns the configured bind address, defaulting to local-only access.
func apiListenAddress() string {
	if address := os.Getenv("API_LISTEN_ADDRESS"); address != "" {
		return address
	}
	return "127.0.0.1:8080"
}

// checkHealth requests the local readiness route with a bounded timeout.
func checkHealth() error {
	address, err := apiHealthcheckAddress(apiListenAddress())
	if err != nil {
		return fmt.Errorf("resolve API health check address: %w", err)
	}

	client := http.Client{Timeout: 2 * time.Second}
	response, err := client.Get("http://" + address + "/health/ready")
	if err != nil {
		return fmt.Errorf("request API readiness: %w", err)
	}
	defer response.Body.Close()

	if response.StatusCode != http.StatusOK {
		return fmt.Errorf("API readiness returned status %d", response.StatusCode)
	}
	return nil
}

// apiHealthcheckAddress maps a configured bind address to a local probe address.
func apiHealthcheckAddress(bindAddress string) (string, error) {
	host, port, err := net.SplitHostPort(bindAddress)
	if err != nil {
		return "", fmt.Errorf("parse API bind address: %w", err)
	}

	switch host {
	case "", "0.0.0.0":
		host = "127.0.0.1"
	case "::":
		host = "::1"
	}

	return net.JoinHostPort(host, port), nil
}

// newRouter creates the API router with only liveness and readiness endpoints.
func newRouter() *gin.Engine {
	router := gin.New()
	router.Use(gin.Recovery())
	router.GET("/health/live", healthHandler)
	router.GET("/health/ready", healthHandler)
	return router
}

// healthHandler reports that the process is responding without exposing configuration.
func healthHandler(c *gin.Context) {
	c.Status(http.StatusOK)
}
