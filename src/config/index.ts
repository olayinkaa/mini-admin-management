const config = {
    isDevelopment: process.env.NODE_ENV === "development",
    isProduction: process.env.NODE_ENV === "production",
    appName: process.env.NEXT_PUBLIC_APP_NAME,
    apiBaseUrl: `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1`,
    httpTimeout: 1000 * 60 * 1, // 1 minutes
};

export default config;
