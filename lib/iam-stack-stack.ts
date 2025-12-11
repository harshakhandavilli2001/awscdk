import * as cdk from 'aws-cdk-lib/core';
import { Construct } from 'constructs';
import { User,Group,Role,ServicePrincipal,ManagedPolicy } from 'aws-cdk-lib/aws-iam';

export class IamStackStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    //Creating IAM users
    const devUser=new User(this,'DevUser',{
      userName:'developer-user'
    });

    const opsUser=new User(this,'OpsUser',{
      userName:'operational-user'
    });

    //Creating IAM groups

    const devGroup=new Group(this,'DeveloperGroup',{
      groupName:'Developers'
    });

    const opsGroup=new Group(this,'OperationalGroup',{
      groupName:'Operations'
    });

    //Add Users to Group
    devGroup.addUser(devUser);
    opsGroup.addUser(opsUser);

    //Attach policies to group
    devGroup.addManagedPolicy(
      ManagedPolicy.fromAwsManagedPolicyName('AmazonS3ReadOnlyAccess')
    );

    opsGroup.addManagedPolicy(
      ManagedPolicy.fromAwsManagedPolicyName('AmazonEC2FullAccess')
    );

    // IAM Role creationss
    const myRole = new Role(this, 'MyIamRole', {
      roleName: 'Myec2Role',
      
      // Who can assume this role? |Which AWS service or IAM identity is allowed to use this IAM Role
      assumedBy: new ServicePrincipal('ec2.amazonaws.com')
    });
    
    //Attach policy to Role

    myRole.addManagedPolicy(ManagedPolicy.fromAwsManagedPolicyName('AmazonS3ReadOnlyAccess'))

/* The 'assumedBy' defines the trust policy that allows EC2 to assume the role.
The AmazonS3ReadOnlyAccess is an AWS-managed permission policy that gives the role read-only access to S3.
So any EC2 instance using this role gets S3 read permissions automatically through temporary STS credentials. */















    
  }
}
