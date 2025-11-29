/* eslint-disable n/no-process-env */

import path from 'path';
import dotenv from 'dotenv';
import moduleAlias from 'module-alias';

// Charger uniquement .env, sans NODE_ENV
dotenv.config({
  path: path.join(__dirname, '../.env'),
});

// Configure moduleAlias
if (__filename.endsWith('js')) {
  moduleAlias.addAlias('@src', __dirname + '/dist');
}

