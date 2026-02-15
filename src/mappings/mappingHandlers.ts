import { EthereumLog } from "@subql/types-ethereum";
import { Address, Reward } from "../types";

// Args come through as plain JS values for small uint types
type RewardClaimedArgs = [
  string,
  string,
  string,
  number,
  number,
  bigint
] & {
  beneficiary: string;
  rewardOwner: string;
  recipient: string;
  rewardEpochId: number;
  claimType: number;
  amount: bigint;
};

async function ensureAddress(id: string): Promise<void> {
  const addr = await Address.get(id);
  if (!addr) {
    await Address.create({ id }).save();
  }
}

export async function handleRewardClaimed(
  event: EthereumLog<RewardClaimedArgs>
): Promise<void> {
  const beneficiary = event.args.beneficiary.toLowerCase();
  const rewardOwner = event.args.rewardOwner.toLowerCase();
  const recipient = event.args.recipient.toLowerCase();

  await ensureAddress(beneficiary);
  await ensureAddress(rewardOwner);
  await ensureAddress(recipient);

  const reward = Reward.create({
    id: `${event.transactionHash}-${event.logIndex}`,
    beneficiaryId: beneficiary,
    rewardOwnerId: rewardOwner,
    recipientId: recipient,
    rewardEpochId: Number(event.args.rewardEpochId),
    claimType: Number(event.args.claimType),
    amount: BigInt(event.args.amount),
    blockHeight: BigInt(event.blockNumber),
  });

  await reward.save();
}
