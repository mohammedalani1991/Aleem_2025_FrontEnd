import AWS from 'aws-sdk';

// Configure AWS SDK
const spacesEndpoint = new AWS.Endpoint('https://sfo3.digitaloceanspaces.com'); // Replace with your region endpoint
const s3 = new AWS.S3({
  endpoint: spacesEndpoint,
  accessKeyId: 'MSFYWSA5A5VZ2ZN5GYVV', // Replace with your actual access key
  secretAccessKey: 'cs9Q8AlUsCWCCbGaanoTBGJaxZf7Vm4/D4V67E4yZVo', // Replace with your actual secret key
});

// Function to upload a file
export const uploadImage = (file) => {
  const params = {
    Bucket: 'arid', // Replace with your space name
    Key: Date.now() + '-' + file.name,
    Body: file,
    ContentType: file.type,
  };

  return new Promise((resolve, reject) => {
    s3.upload(params, (err, data) => {
      if (err) {
        return reject(err);
      }
      resolve(data.Location);
    });
  });
};
