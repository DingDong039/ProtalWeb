package handler

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/google/uuid"
	"github.com/protal-web/backend/internal/service"
)

type AdminHandler struct {
	svc *service.AdminService
}

func NewAdminHandler(svc *service.AdminService) *AdminHandler {
	return &AdminHandler{svc: svc}
}

func (h *AdminHandler) ListUsers(c *gin.Context) {
	role, exists := c.Get("role")
	if !exists || role != "admin" {
		c.JSON(http.StatusForbidden, gin.H{"error": "Forbidden"})
		return
	}

	page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
	limit, _ := strconv.Atoi(c.DefaultQuery("limit", "10"))
	search := c.Query("search")

	res, err := h.svc.ListUsers(c.Request.Context(), page, limit, search)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch users"})
		return
	}

	c.JSON(http.StatusOK, res)
}

type AssignAppRequest struct {
	AppID string `json:"app_id" binding:"required"`
}

func (h *AdminHandler) AssignApp(c *gin.Context) {
	userID, err := uuid.Parse(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid user ID"})
		return
	}

	var req AssignAppRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	appID, err := uuid.Parse(req.AppID)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid app ID"})
		return
	}

	if err := h.svc.AssignApp(c.Request.Context(), userID, appID); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to assign app"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "assigned"})
}

func (h *AdminHandler) UnassignApp(c *gin.Context) {
	userID, err := uuid.Parse(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid user ID"})
		return
	}

	appID, err := uuid.Parse(c.Param("appId"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid app ID"})
		return
	}

	if err := h.svc.UnassignApp(c.Request.Context(), userID, appID); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to unassign app"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "unassigned"})
}

func (h *AdminHandler) GetUserApps(c *gin.Context) {
	userID, err := uuid.Parse(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid user ID"})
		return
	}

	appIDs, err := h.svc.GetUserApps(c.Request.Context(), userID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch user apps"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"app_ids": appIDs})
}
