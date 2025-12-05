package main

import (
	"database/sql"
	"fmt"
	"log"

	_ "github.com/lib/pq"
	"github.com/protal-web/backend/internal/config"
	"github.com/protal-web/backend/internal/handler"
	"github.com/protal-web/backend/internal/repository"
	"github.com/protal-web/backend/internal/service"
	"github.com/protal-web/backend/pkg/logger"
)

func main() {
	// Initialize Logger
	if err := logger.InitLogger(); err != nil {
		log.Fatalf("Failed to init logger: %v", err)
	}

	// Load Configuration
	cfg, err := config.LoadConfig()
	if err != nil {
		logger.Log.Error("Failed to load config", "error", err)
		log.Fatalf("Failed to load config: %v", err)
	}

	// Database Connection
	db, err := sql.Open("postgres", cfg.DBUrl)
	if err != nil {
		logger.Log.Error("Failed to connect to database", "error", err)
		log.Fatalf("Failed to connect to database: %v", err)
	}
	defer db.Close()

	// Init Dependencies
	userRepo := repository.NewPostgresRepo(db)
	profileRepo := repository.NewProfileRepo(db)

	authService := service.NewAuthService(userRepo, cfg)
	appService := service.NewAppService(userRepo)
	profileService := service.NewProfileService(profileRepo, userRepo)
	adminService := service.NewAdminService(userRepo)

	// Initialize Handlers
	authHandler := handler.NewAuthHandler(authService)
	appHandler := handler.NewAppHandler(appService)
	profileHandler := handler.NewProfileHandler(profileService)
	adminHandler := handler.NewAdminHandler(adminService)

	// Setup Router
	r := handler.SetupRouter(cfg, authHandler, appHandler, profileHandler, adminHandler)

	// Run Server
	addr := fmt.Sprintf(":%s", cfg.Port)
	logger.Log.Info("Starting server", "addr", addr)
	if err := r.Run(addr); err != nil {
		logger.Log.Error("Failed to start server", "error", err)
	}
}
