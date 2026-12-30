module.exports = {
  apps: [
    {
      name: "vip-networkswebsite",
      script: "./dist/index.cjs",
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "500M",
      env: {
        NODE_ENV: "production",
        PORT: 3017,
        SESSION_SECRET: "dFCXiABW39RrD2UwZZc/ZFg7IlPhoMsqbWIG1qa9BcTDUy9GgxmJvnrcrR0uS11aYQB7drAxeliEZeOT/uR+sg==",
        HOSTINGER_SMTP_PASSWORD: process.env.HOSTINGER_SMTP_PASSWORD,
      },
    },
  ],
};
