const ENVIRONMENT: "dev" | "prod" = "dev"; // Change this to 'prod' when needed

interface Config {
  url: string;
  email: string;
  password: string;
}

const devConfig: Config = {
  url: "https://testing.trackstack.app/",
  email: "nauman+autol@trackstack.app",
  password: "your_dev_password_here",
};

const prodConfig: Config = {
  url: "https://my.trackstack.app/",
  email: "nauman+autol@trackstack.app",
  password: "your_prod_password_here",
};

// ✅ Fixed logic: if ENVIRONMENT is 'dev', use devConfig
const config: Config = ENVIRONMENT === "dev" ? devConfig : prodConfig;

export default config;
