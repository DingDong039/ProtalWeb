package logger

import (
	"io"
	"log/slog"
	"os"
	"path/filepath"
)

var Log *slog.Logger

func InitLogger() error {
	// Create logs directory if not exists
	logDir := "logs"
	if err := os.MkdirAll(logDir, 0755); err != nil {
		return err
	}

	// Open log file
	logFile, err := os.OpenFile(filepath.Join(logDir, "app.log"), os.O_CREATE|os.O_WRONLY|os.O_APPEND, 0666)
	if err != nil {
		return err
	}

	// Create MultiWriter
	multiWriter := io.MultiWriter(os.Stdout, logFile)

	// Setup Handler options
	opts := &slog.HandlerOptions{
		Level: slog.LevelDebug,
	}

	// Create Logger
	handler := slog.NewJSONHandler(multiWriter, opts)
	Log = slog.New(handler)

	// Set as default logger
	slog.SetDefault(Log)

	Log.Info("Logger initialized")
	return nil
}
