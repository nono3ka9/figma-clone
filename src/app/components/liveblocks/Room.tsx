"use client";

import type { ReactNode } from "react";
import { LiveblocksProvider, RoomProvider } from "@liveblocks/react";
import { LiveList, LiveMap, LiveObject } from "@liveblocks/client";
import type { Layer } from "../../../types";

export function Room({
  children,
  roomId,
}: {
  children: ReactNode;
  roomId: string;
}) {
  return (
    <div>
      <LiveblocksProvider authEndpoint="">
        <RoomProvider
          id={roomId}
          initialPresence={{
            selection: [],
            cursor: null,
            penColor: null,
            pencilDraft: null,
          }}
          initialStorage={{
            roomColor: { r: 30, g: 30, b: 30 },
            layers: new LiveMap<string, LiveObject<Layer>>(),
            layerIds: new LiveList([]),
          }}
        >
          <p></p>
        </RoomProvider>
      </LiveblocksProvider>
    </div>
  );
}
