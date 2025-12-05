aws s3 mb s3://mybucket-sai
aws s3 ls
aws s3 cp file.txt s3://mybucket-sai
aws s3 cp s3://mybucket-sai/file.txt ./localfile.txt 
aws s3 sync ./myfolder s3://mybucket-sai/