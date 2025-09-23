// Admin Portal Configuration
// This secret path ensures only authorized personnel can access the admin portal

export const ADMIN_BASE_PATH = '/super-admin-portal-secure-2024';

// Admin routes configuration
export const ADMIN_ROUTES = {
  LOGIN: `${ADMIN_BASE_PATH}/login`,
  DASHBOARD: ADMIN_BASE_PATH,
  USERS: `${ADMIN_BASE_PATH}/users`,
  PRODUCTS: `${ADMIN_BASE_PATH}/products`,
  CATEGORIES: `${ADMIN_BASE_PATH}/categories`,
  ORDERS: `${ADMIN_BASE_PATH}/orders`,
  ANALYTICS: `${ADMIN_BASE_PATH}/analytics`,
  SETTINGS: `${ADMIN_BASE_PATH}/settings`
};

export default {
  ADMIN_BASE_PATH,
  ADMIN_ROUTES
};
