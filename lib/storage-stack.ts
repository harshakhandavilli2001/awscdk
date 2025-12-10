import * as cdk from "aws-cdk-lib";
import * as s3 from "aws-cdk-lib/aws-s3";
import * as dynamodb from "aws-cdk-lib/aws-dynamodb";
import { Construct } from "constructs";

export class StorageStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    // S3 bucket
    new s3.Bucket(this, "MyBucket", {
      bucketName: `my-bucket-example-${this.account}-${this.region}`,
      versioned: true,
    });

    // DynamoDB table
    new dynamodb.Table(this, "MyTable", {
      tableName: `my-table-${this.region}`,
      partitionKey: { name: "id", type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
    });
  }
}
