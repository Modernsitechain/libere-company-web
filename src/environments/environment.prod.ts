import { AppEnvironmentEnum } from '@core/enums';
import app from 'package.json';

export const environment = {
  version: app.version.toString(),
  env: AppEnvironmentEnum.PRODUCTION,
  baseUrl: 'https://efc9-182-0-98-175.ngrok-free.app/api/',
};
