#!/usr/bin/env node 
import * as cdk from 'aws-cdk-lib/core'; 
import { AlbStack } from '../lib/alb-connect-stack'; 
const app = new cdk.App(); 
new AlbStack(app, 'AlbStack', { });