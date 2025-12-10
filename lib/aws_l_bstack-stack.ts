import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';

import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as elbv2 from 'aws-cdk-lib/aws-elasticloadbalancingv2';
import * as autoscaling from 'aws-cdk-lib/aws-autoscaling';
// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class AwsLBstackStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const vpc=new ec2.Vpc(this,'MyVpc-stack',{
      maxAzs:2
    });//creates a new VPC with 2 Availability Zones

    const albSG=new ec2.SecurityGroup(this,'alb-sg-stack',{
      vpc,
      allowAllOutbound:true
    });
    albSG.addIngressRule(ec2.Peer.anyIpv4(),ec2.Port.tcp(80),'Allow HTTP');
    //Allow incoming traffic into this Security Group -> albsg
    //Allow anyone on the internet (0.0.0.0/0) to access this Security Group over HTTP port 80.

    const alb = new elbv2.ApplicationLoadBalancer(this,'MyALB-stack',{
      vpc, //You are telling the ALB in which VPC it should be created.
      internetFacing:true, //means the ALB is public
      securityGroup:albSG //attach the Security Group
    });
    const listner=alb.addListener('Listener',{
      port:80,
      open:true
    })//Create a listener on port 80 so the ALB can accept HTTP traffic from the internet
    const asg=new autoscaling.AutoScalingGroup(this,'ASG',{
      vpc,
      instanceType:ec2.InstanceType.of(ec2.InstanceClass.T3,ec2.InstanceSize.MICRO),
      machineImage:ec2.MachineImage.latestAmazonLinux2023(),
      minCapacity:2,
      maxCapacity:4
    });//Create an Auto Scaling Group inside my VPC that launches T3.micro EC2 instances using Amazon Linux 2023. Keep at least 2 instances running and allow scaling up to 4 instances
    asg.addUserData(`#!/bin/bash
      yum install -y httpd
      echo "<h1>Hello from AutoScaling Group behind ALB"</h1>/var/www/html/index.html
      systemctl enable httpd
      systemctl start httpd`);

      listner.addTargets('TargetGroup',{
        port:80,
        targets:[asg],
        healthCheck:{
          path:'/',
          interval:cdk.Duration.seconds(30)
        }
      });

      new cdk.CfnOutput(this,'ALBDNS',{
        value:alb.loadBalancerDnsName
      });


  }
}
