import { currentProfile } from "@/lib/current-profile";
import { db } from "@/lib/db";
import { redirectToSignIn } from "@clerk/nextjs";
import { redirect } from "next/navigation";
import React from "react";

interface ServerIdPageProps {
  params: {
    serverId: string;
  };
}

const ServerIdPage: React.FC<ServerIdPageProps> = async ({
  params: { serverId },
}) => {
  const profile = await currentProfile();

  if (!profile) return redirectToSignIn();

  const server = await db.server.findUnique({
    where: {
      id: serverId,
      members: {
        some: {
          profileId: profile.id,
        },
      },
    },
    include: {
      channels: {
        where: {
          name: "general",
        },
        orderBy: {
          createdAt: "asc",
        },
      },
    },
  });

  const initialChannel = server?.channels?.[0];

  if (!initialChannel) {
    return (
      <div className="flex h-full items-center justify-center bg-white text-center dark:bg-[#313338]">
        <div className="space-y-2 px-6">
          <h1 className="text-xl font-semibold text-zinc-900 dark:text-white">
            Aucun canal général disponible
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Sélectionnez un canal dans la barre latérale pour commencer à discuter.
          </p>
        </div>
      </div>
    );
  }

  return redirect(`/servers/${serverId}/channels/${initialChannel.id}`);

};

export default ServerIdPage;
