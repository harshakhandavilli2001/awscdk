import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as cloudwatch from 'aws-cdk-lib/aws-cloudwatch';

export class MultiRegionEc2Stack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const region = cdk.Stack.of(this).region;

    /**
     * EC2 + CPU + Memory alarms
     * Regions: us-west-2 and ap-south-1
     */
    if (region === 'us-west-2' || region === 'ap-south-1') {
      const vpc = new ec2.Vpc(this, 'Vpc', {
        maxAzs: 2,
      });

      const instance = new ec2.Instance(this, 'Ec2Instance', {
        vpc,
        instanceType: ec2.InstanceType.of(
          ec2.InstanceClass.T3,
          ec2.InstanceSize.MICRO
        ),
        // ✅ Region-safe AMI (no hardcoding)
        machineImage: ec2.MachineImage.latestAmazonLinux2023(),
      });

     new cloudwatch.Alarm(this, 'CpuAlarm', {
  metric: new cloudwatch.Metric({
    namespace: 'AWS/EC2',
    metricName: 'CPUUtilization',
    dimensionsMap: {
      InstanceId: instance.instanceId,
    },
    statistic: 'Average',
    period: cdk.Duration.minutes(5),
  }),
  threshold: 70,
  evaluationPeriods: 1,
  comparisonOperator:
    cloudwatch.ComparisonOperator.GREATER_THAN_THRESHOLD,
});

      // ✅ Memory Alarm (requires CloudWatch Agent on EC2)
      new cloudwatch.Alarm(this, 'MemoryAlarm', {
        metric: new cloudwatch.Metric({
          namespace: 'CWAgent',
          metricName: 'mem_used_percent',
          dimensionsMap: {
            InstanceId: instance.instanceId,
          },
          statistic: 'Average',
          period: cdk.Duration.minutes(5),
        }),
        threshold: 75,
        evaluationPeriods: 1,
        comparisonOperator:
          cloudwatch.ComparisonOperator.GREATER_THAN_THRESHOLD,
      });

      /**
       * Extra alarms ONLY for ap-south-1
       */
      if (region === 'ap-south-1') {
        // Disk Alarm
        new cloudwatch.Alarm(this, 'DiskAlarm', {
          metric: new cloudwatch.Metric({
            namespace: 'CWAgent',
            metricName: 'disk_used_percent',
            dimensionsMap: {
              InstanceId: instance.instanceId,
              path: '/',
              fstype: 'xfs',
            },
            statistic: 'Average',
            period: cdk.Duration.minutes(5),
          }),
          threshold: 80,
          evaluationPeriods: 1,
          comparisonOperator:
            cloudwatch.ComparisonOperator.GREATER_THAN_THRESHOLD,
        });

        // Status Check Alarm
        new cloudwatch.Alarm(this, 'StatusCheckAlarm', {
          metric: new cloudwatch.Metric({
            namespace: 'AWS/EC2',
            metricName: 'StatusCheckFailed',
            dimensionsMap: {
              InstanceId: instance.instanceId,
            },
            statistic: 'Maximum',
            period: cdk.Duration.minutes(5),
          }),
          threshold: 1,
          evaluationPeriods: 1,
          comparisonOperator:
            cloudwatch.ComparisonOperator.GREATER_THAN_OR_EQUAL_TO_THRESHOLD,
        });
      }
    }
  }
}
