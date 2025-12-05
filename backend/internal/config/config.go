package config

import (
	"github.com/spf13/viper"
)

type Config struct {
	Port           string `mapstructure:"PORT"`
	DBUrl          string `mapstructure:"DATABASE_URL"`
	JWTSecret      string `mapstructure:"JWT_SECRET"`
	AllowedOrigins string `mapstructure:"ALLOWED_ORIGINS"`
}

func LoadConfig() (*Config, error) {
	viper.SetEnvPrefix("PROTAL")
	viper.AutomaticEnv()

	// Bind specific env vars that might not have the prefix if needed,
	// or rely on docker-compose passing them as is.
	// Viper AutomaticEnv matches uppercase keys.
	// If we use .env file in docker-compose, they are set as env vars.

	viper.BindEnv("PORT")
	viper.BindEnv("DATABASE_URL")
	viper.BindEnv("JWT_SECRET")
	viper.BindEnv("ALLOWED_ORIGINS")

	// Set defaults
	viper.SetDefault("PORT", "8080")
	viper.SetDefault("ALLOWED_ORIGINS", "*")

	var cfg Config
	if err := viper.Unmarshal(&cfg); err != nil {
		return nil, err
	}
	return &cfg, nil
}
