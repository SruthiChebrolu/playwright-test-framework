// Public demo accounts published on https://www.saucedemo.com
export const PASSWORD = process.env.SAUCE_PASSWORD ?? 'secret_sauce';

export const USERS = {
  standard: 'standard_user',
  lockedOut: 'locked_out_user',
  problem: 'problem_user',
  performanceGlitch: 'performance_glitch_user',
} as const;

export const CUSTOMER = {
  firstName: 'Test',
  lastName: 'Customer',
  postalCode: '75024',
};
