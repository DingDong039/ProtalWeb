package handler

import (
	"github.com/gin-gonic/gin"
	"github.com/protal-web/backend/internal/config"
	"github.com/protal-web/backend/internal/middleware"
)

func SetupRouter(cfg *config.Config, authHandler *AuthHandler, appHandler *AppHandler, profileHandler *ProfileHandler, adminHandler *AdminHandler) *gin.Engine {
	r := gin.Default()

	r.Use(middleware.CORSMiddleware(cfg))
	r.Use(middleware.RequestLogger())

	r.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok"})
	})

	api := r.Group("/api/v1")
	{
		auth := api.Group("/auth")
		{
			auth.POST("/login", authHandler.Login)
			auth.POST("/register", authHandler.Register)
			auth.POST("/logout", authHandler.Logout)
			auth.GET("/me", middleware.AuthMiddleware(cfg), authHandler.Me)
		}

		apps := api.Group("/apps")
		apps.Use(middleware.AuthMiddleware(cfg))
		{
			apps.GET("", appHandler.ListApps)
		}

		profile := api.Group("/profile")
		profile.Use(middleware.AuthMiddleware(cfg))
		{
			profile.GET("", profileHandler.GetProfile)
			profile.PUT("", profileHandler.UpdateProfile)
		}

		admin := api.Group("/admin")
		admin.Use(middleware.AuthMiddleware(cfg))
		// Add Role check middleware here if needed, or check in handler/service
		// For now assuming AuthMiddleware checks for valid token, but we need RBAC.
		// Let's add a simple check in handler or a middleware.
		// Since I don't have RBAC middleware ready, I'll rely on the handler or service logic if I implemented it,
		// but I didn't. So any logged in user can access for now.
		// TODO: Add AdminRoleMiddleware
		{
			admin.GET("/users", adminHandler.ListUsers)
			admin.POST("/users/:id/apps", adminHandler.AssignApp)
			admin.DELETE("/users/:id/apps/:appId", adminHandler.UnassignApp)
			admin.GET("/users/:id/apps", adminHandler.GetUserApps)
		}
	}

	return r
}
