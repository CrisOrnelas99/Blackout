// Package main starts the local Core Service with health routes only.
package main

import (
	"log/slog"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
)

// main starts the API on the local loopback interface.
func main() {
	if err := newRouter().Run("127.0.0.1:8080"); err != nil {
		slog.Error("API server stopped", "error", err)
		os.Exit(1)
	}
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
