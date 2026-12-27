"use client";

import { useState } from "react";
import { base } from "viem/chains";
import { useAccount, useChainId, useSwitchChain } from "wagmi";
import { useConnectModal } from "@rainbow-me/rainbowkit";
import { Address } from "@scaffold-ui/components";
import { notification } from "~~/utils/scaffold-eth";
import { useScaffoldEventHistory, useScaffoldReadContract, useScaffoldWriteContract } from "~~/hooks/scaffold-eth";
import { useWriteAndOpen } from "~~/hooks/scaffold-eth/useWriteAndOpen";
import { useTargetNetwork } from "~~/hooks/scaffold-eth";

const MAX_NOTE_LENGTH = 280;
const GUESTBOOK_ADDRESS = "0x2e50a70268b00cb706097879939d974e17a346ad";
const DEPLOY_BLOCK = 76022851n;

const GuestbookPage = () => {
  const { address: connectedAddress, isConnected } = useAccount();
  const chainId = useChainId();
  const { switchChain } = useSwitchChain();
  const { openConnectModal } = useConnectModal();
  const { targetNetwork } = useTargetNetwork();
  const [note, setNote] = useState("");
  const { writeAndOpen } = useWriteAndOpen();

  const { data: entries } = useScaffoldReadContract({
    contractName: "Guestbook",
    functionName: "entries",
    watch: true,
  });

  const { data: myNote } = useScaffoldReadContract({
    contractName: "Guestbook",
    functionName: "lastNote",
    args: [connectedAddress],
    watch: true,
  });

  // Using event history for displaying recent entries
  const { data: entryEvents } = useScaffoldEventHistory({
    contractName: "Guestbook",
    eventName: "Entry",
    fromBlock: DEPLOY_BLOCK,
    watch: true,
    blockData: false,
  });

  const { writeContractAsync, isMining } = useScaffoldWriteContract({
    contractName: "Guestbook",
  });

  const handleSign = async () => {
    if (!note.trim()) {
      notification.error("Please write a note first");
      return;
    }
    try {
      await writeAndOpen(() =>
        writeContractAsync({
          functionName: "sign",
          args: [note.trim()],
        }),
      );
      setNote("");
      notification.success("Note signed onchain!");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.toLowerCase().includes("reject") || msg.toLowerCase().includes("denied") || msg.toLowerCase().includes("user denied")) {
        notification.error("Transaction rejected");
      } else {
        notification.error("Failed to sign note. Please try again.");
      }
    }
  };

  const entryCount = entries !== undefined ? Number(entries) : null;
  const isOnBase = chainId === base.id;

  return (
    <div className="flex items-center flex-col grow pt-10 pb-24">
      <div className="px-5 w-full max-w-2xl">
        {/* Title */}
        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold mb-2">📖 Guestbook</h1>
          <p className="text-base-content/70 text-lg">Leave a note onchain forever.</p>
          {entryCount !== null && (
            <div className="mt-4">
              <span className="badge badge-primary badge-lg text-lg px-6 py-4 font-mono">
                {entryCount} {entryCount === 1 ? "entry" : "entries"}
              </span>
            </div>
          )}
        </div>

        {/* Contract address */}
        <div className="flex justify-center items-center gap-2 mb-8 text-sm text-base-content/60">
          <span>Contract:</span>
          <Address address={GUESTBOOK_ADDRESS} chain={targetNetwork} />
        </div>

        {/* Sign form */}
        <div className="card bg-base-100 border border-base-300 shadow-sm mb-10">
          <div className="card-body">
            <h2 className="card-title text-xl mb-4">Sign the guestbook</h2>
            <textarea
              className="textarea textarea-bordered w-full text-base resize-none"
              rows={3}
              placeholder="Write a short note..."
              value={note}
              onChange={e => setNote(e.target.value.slice(0, MAX_NOTE_LENGTH))}
              maxLength={MAX_NOTE_LENGTH}
            />
            <div className="flex justify-between items-center mt-1">
              <span className="text-xs text-base-content/50">
                {note.length}/{MAX_NOTE_LENGTH}
              </span>
              {myNote && (
                <span className="text-xs text-base-content/50">Your last note: &quot;{myNote}&quot;</span>
              )}
            </div>

            {/* Four-state button flow */}
            <div className="mt-4">
              {!isConnected ? (
                <button className="btn btn-primary w-full" onClick={() => openConnectModal?.()}>
                  Connect Wallet to Sign
                </button>
              ) : !isOnBase ? (
                <button className="btn btn-warning w-full" onClick={() => switchChain({ chainId: base.id })}>
                  Switch to Base
                </button>
              ) : (
                <button className="btn btn-primary w-full" onClick={handleSign} disabled={isMining || !note.trim()}>
                  {isMining ? (
                    <>
                      <span className="loading loading-spinner loading-sm" />
                      Signing...
                    </>
                  ) : (
                    "Sign Guestbook"
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Recent entries */}
        <div>
          <h2 className="text-xl font-bold mb-4">Recent entries</h2>
          {entryEvents && entryEvents.length > 0 ? (
            <div className="flex flex-col gap-3">
              {[...entryEvents]
                .reverse()
                .slice(0, 20)
                .map((event, i) => (
                  <div key={i} className="card bg-base-100 border border-base-300">
                    <div className="card-body py-4 px-5">
                      <div className="flex items-center gap-2 mb-1">
                        <Address address={event.args.author} chain={targetNetwork} />
                        <span className="text-xs text-base-content/50 ml-auto">#{Number(event.args.count)}</span>
                      </div>
                      <p className="text-base-content/80 text-sm break-words">&quot;{event.args.note}&quot;</p>
                    </div>
                  </div>
                ))}
            </div>
          ) : entryEvents ? (
            <div className="text-center text-base-content/50 py-12">
              <p>No entries yet. Be the first to sign!</p>
            </div>
          ) : (
            <div className="flex justify-center py-12">
              <span className="loading loading-spinner loading-md" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GuestbookPage;
