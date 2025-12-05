aws ec2 run-instances \
  --image-id ami-0f00d706c4a80fd93 \
  --count 1 \
  --instance-type t3.micro \
  --key-name keydsh \
  --security-groups launch-wizard-2