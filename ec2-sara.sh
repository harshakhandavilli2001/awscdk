aws ec2 run-instances \
  --image-id ami-0e4b5d31e60aa0acd \
  --instance-type t3.micro \
  --key-name srashti \
  --security-group-ids sg-01e828e8f7a684103 \
  --subnet-id subnet-01d2ab6f9aa5f5b60 \
  --associate-public-ip-address \
  --region ap-southeast-1 \
  --count 1