aws ec2 create-subnet --vpc-id vpc-03c5e33fa089bccac --cidr-block 10.0.1.0/24 --availability-zone us-east-1a --tag-specifications 'ResourceType=subnet,Tags=[{Key=Name,Value=akSubnet}]'
