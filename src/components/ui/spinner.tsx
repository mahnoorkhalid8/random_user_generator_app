"use client";

import {Loader, Loader2} from "lucide-react";

export const Spinner = ({ size= 24 } : { size?: number }) => (
    <Loader2
        className="animate-spin text-muted-foreground"
        style={{ width: size, height: size }}
    />
);