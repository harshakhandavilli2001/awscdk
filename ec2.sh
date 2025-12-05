aws ec2 run-instances \
  --image-id ami-0d176f79571d18a8f \
  --count 1 \
  --instance-type t3.micro \
  --key-name keydiv \
  --security-groups launch-wizard-1
