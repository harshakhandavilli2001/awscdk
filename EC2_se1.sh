aws ec2 run-instances \
  --image-id ami-0e4b5d31e60aa0acd \
  --instance-type t3.micro \
  --key-name inchara \
  --security-group-ids sg-04065d432629068b3 \
  --subnet-id subnet-0db65df629e989d03 \
  --associate-public-ip-address \
  --region ap-southeast-1 \
  --count 1