import { createPublicClient, http, parseAbi, formatUnits, formatEther } from "viem";
import { celo } from "viem/chains";
const pc = createPublicClient({ chain: celo, transport: http("https://forno.celo.org") });
const W = "0xc9a4F9af5c56D2E5260D217b20F27E46873436E5";
const erc20 = parseAbi(["function balanceOf(address) view returns (uint256)"]);
const toks = {
  cNGN:["0xF6829D7393dAe24509eb1E52eE8e572e2E271a4f",6],
  USDT:["0x48065fbBE25f71C9282ddf5e1cD6D6A887483D5e",6],
  USDC:["0xcebA9300f2b948710d2653dD7B07f33A8B32118C",6],
};
console.log("CELO:", formatEther(await pc.getBalance({address:W})));
for (const [k,[a,d]] of Object.entries(toks)) {
  const b = await pc.readContract({address:a,abi:erc20,functionName:"balanceOf",args:[W]});
  console.log(k+":", formatUnits(b,d));
}
console.log("tx count (nonce):", await pc.getTransactionCount({address:W}));
// Self Agent ID registered?
const said = await pc.readContract({address:"0xaC3DF9ABf80d0F5c020C06B04Cced27763355944",abi:erc20,functionName:"balanceOf",args:[W]}).catch(()=>"err");
console.log("Self Agent ID balance:", said.toString?.()??said);
// ERC-8004 still there
const e8004 = await pc.readContract({address:"0x8004A169FB4a3325136EB29fA0ceB6D2e539a432",abi:erc20,functionName:"balanceOf",args:[W]});
console.log("ERC-8004 balance:", e8004.toString());
