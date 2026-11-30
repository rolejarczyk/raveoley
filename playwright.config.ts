import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./tests',use:{baseURL:process.env.TEST_URL || 'https://raveoley.com',headless:true,channel:'chrome'},reporter:'list'});
