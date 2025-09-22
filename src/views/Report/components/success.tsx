import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { CircleCheckBig, Clock, Receipt } from "lucide-react";
import React from "react";

const TimelineStep = ({ icon, title, status, description, variant }: { icon: React.ReactNode, title: string, status: string, description: string, variant: string }) => {
    const badgeClass = {
        complete: "bg-green-600 hover:bg-green-600/90 text-primary-foreground",
        pending: "bg-orange-500 hover:bg-orange-500/90 text-primary-foreground",
        upcoming: "",
    };

    const borderClass = {
        complete: "border-green-600",
        pending: "border-border",
        upcoming: "border-border",
    };

    return (
        <div
            className={`flex w-full flex-col items-start gap-5 rounded-lg border bg-card p-5 sm:flex-row sm:items-center ${borderClass[variant as keyof typeof borderClass]}`}
        >
            {icon}
            <div className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <p className="text-base font-medium text-foreground">{title}</p>
                    <Badge
                        variant={variant === "upcoming" ? "secondary" : "default"}
                        className={badgeClass[variant as keyof typeof badgeClass]}
                    >
                        {status}
                    </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{description}</p>
            </div>
        </div>
    );
};

export default function ConfirmationCard() {
    return (
        <div className="flex w-full flex-col items-center gap-6 rounded-xl border bg-card p-5 shadow-sm">
            <div className="flex flex-col items-center gap-6 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-sky-600">
                    <CircleCheckBig className="h-8 w-8 text-white" />
                </div>
                <div className="flex flex-col items-center gap-3">
                    <h1 className="text-3xl font-bold">Participant Confirmation</h1>
                    <p className="max-w-xl text-sm text-gray-500">
                        Your service configuration has been sent to Alex Johnson for
                        approval. You’ll be notified once they confirm the arrangement.
                    </p>
                </div>
            </div>

            <Separator className="w-full" />

            <div className="flex w-full flex-col gap-4">
                <div className="flex flex-col gap-2 px-2">
                    <h2 className="text-xl font-semibold text-card-foreground">
                        Process Timeline
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        Track the progress of your service setup
                    </p>
                </div>
                <div className="flex w-full flex-col items-stretch justify-between gap-4 md:flex-row md:items-center">
                    <TimelineStep
                        icon={<CircleCheckBig className="h-6 w-6 text-green-600" />}
                        title="Service Confirmation"
                        status="COMPLETE"
                        description="Completed – Provider details and service scope confirmed"
                        variant="complete"
                    />
                    <Separator orientation="vertical" className=" h-auto w-[2px] flex-grow self-stretch border-dashed md:block" />
                    <TimelineStep
                        icon={<Clock className="h-6 w-6 text-orange-600" />}
                        title="Participant Verification"
                        status="PENDING"
                        description="Pending – Awaiting participant approval and sign-off"
                        variant="pending"
                    />
                    <Separator orientation="vertical" className="h-auto w-[2px] flex-grow self-stretch border-dashed md:block" />
                    <TimelineStep
                        icon={<Receipt className="h-6 w-6 text-muted-foreground" />}
                        title="Invoice Payment"
                        status="UPCOMING"
                        description="Resume – Invoice processing will continue after participant verification"
                        variant="upcoming"
                    />
                </div>
            </div>
        </div>
    );
}