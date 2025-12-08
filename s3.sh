aws s3 mb s3://mybucket-sribucket
aws s3 ls
aws s3 cp file.txt s3://mybucket-sribucket/
aws s3 cp s3://mybucket-sribucket/file.txt ./localfile.txt 
aws s3 .\project s3://mybucket-sribucket/
#aws s3 sync . s3://mybucket-sribucket/

aws s3 sync ./NewFolder s3://mybucket-sribucket/

