import Web3 from "web3";

const getWeb3 = () =>
  new Promise((resolve, reject) => {
    try {
      const provider = new Web3.providers.HttpProvider("http://127.0.0.1:8545");
      const web3 = new Web3(provider);
      console.log("Using forced local web3 provider http://127.0.0.1:8545");
      resolve(web3);
    } catch (err) {
      reject(err);
    }
  });

export default getWeb3;

