aws ec2 create-subnet \
  --vpc-id vpc-089ba03489dedba20 \
  --cidr-block 172.31.96.0/20 \
  --availability-zone us-east-1d \
  --tag-specifications 'ResourceType=subnet,Tags=[{Key=Name,Value=MySubnet2}]'

