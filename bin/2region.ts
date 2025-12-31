#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib';
import { MultiRegionEc2Stack} from '../lib/2region-stack';
const app = new cdk.App();

// Deploy stack in AP-SOUTH-1 (existing EC2 + 4 alarms)
new MultiRegionEc2Stack(app, 'MultiRegionStackAPSouth', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: 'ap-south-1',
  },
});

// Deploy stack in US-WEST-2 (new EC2 + CPU + Memory alarms)
new MultiRegionEc2Stack(app, 'MultiRegionStackUSWest2', {
  env: {
    account: process.env.CDK_DEFAULT_ACCOUNT,
    region: 'us-west-2',
  },
});
