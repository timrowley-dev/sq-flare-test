import {
  EthereumProject,
  EthereumDatasourceKind,
  EthereumHandlerKind,
} from "@subql/types-ethereum";

const FLARE_RPC = process.env.FLARE_RPC_ENDPOINT!;
const FLARE_DICTIONARY = process.env.FLARE_DICTIONARY!;

const project: EthereumProject = {
  specVersion: "1.0.0",
  version: "0.0.1",
  name: "sq-indexer-test-flare",
  description: "Bare-bones Flare indexer for dictionary debugging",

  runner: {
    node: {
      name: "@subql/node-ethereum",
      version: ">=3.0.1",
    },
    query: {
      name: "@subql/query",
      version: "*",
    },
  },

  schema: {
    file: "./schema.graphql",
  },

  network: {
    chainId: "14", // Flare mainnet
    endpoint: [FLARE_RPC],
    dictionary: FLARE_DICTIONARY,
  },

  dataSources: [
    {
      kind: EthereumDatasourceKind.Runtime,
      startBlock: 29549020,
      options: {
        abi: "rewardManager",
        address: "0xC8f55c5aA2C752eE285Bd872855C749f4ee6239B",
      },
      assets: new Map([
        ["rewardManager", { file: "./abis/rewardManager.abi.json" }],
      ]),
      mapping: {
        file: "./dist/index.js",
        handlers: [
          {
            handler: "handleRewardClaimed",
            kind: EthereumHandlerKind.Event,
            filter: {
              topics: [
                "RewardClaimed(address indexed beneficiary, address indexed rewardOwner, address indexed recipient, uint24 rewardEpochId, uint8 claimType, uint120 amount)",
              ],
            },
          },
        ],
      },
    },
  ],

  repository: "",
};

export default project;
