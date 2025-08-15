import { MetadataRoute } from "next";

const robots = (): MetadataRoute.Robots => {
  if (process.env.APP_ENV !== "production") {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
  };
};

export default robots;
