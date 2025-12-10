import * as cdk from "aws-cdk-lib";
import { NetworkStack } from "../lib/network-stack";
import { StorageStack } from "../lib/storage-stack";
import { ComputeStack } from "../lib/compute-stack";

const app = new cdk.App();

// Deploy VPC stack
const network = new NetworkStack(app, "network-stack", {
  env: { region: "us-east-1" },
});

// Deploy S3 + DynamoDB stack
const storage = new StorageStack(app, "storage-stack", {
  env: { region: "us-east-1" },
});

// Deploy EC2 stack that needs VPC from NetworkStack
new ComputeStack(app, "compute-stack", {
  vpc: network.vpc,
  env: { region: "us-east-1" },
});
