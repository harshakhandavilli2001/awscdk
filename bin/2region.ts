#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { MultiRegionEc2Stack } from '../lib/2region-stack';

const app = new cdk.App();

const account = process.env.CDK_DEFAULT_ACCOUNT;

/**
 * us-west-2 stack
 */
new MultiRegionEc2Stack(app, 'Ec2UsWest2Stack', {
  env: {
    account,
    region: 'us-west-2',
  },
});

/**
 * ap-south-1 stack
 */
new MultiRegionEc2Stack(app, 'Ec2ApSouth1Stack', {
  env: {
    account,
    region: 'ap-south-1',
  },
});
