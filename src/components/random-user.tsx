"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { CSSTransition } from "react-transition-group";
import { MailIcon, MapPinIcon, UserIcon, InfoIcon } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

interface User {
    name: string;
    email: string;
    address: string;
    image: string;
    description: string;
};

export default function RandomUser() {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [showThanks, setShowThanks] = useState(false);

    const nodeRef = useRef(null);

    const fetchRandomUser = async () => {
        try{
            setLoading(true);
            setError(null);

            const res = await fetch("https://randomuser.me/api");
            const data = await res.json();
            const fetched = data.results[0];

            const RandomUser: User = {
                name: `${fetched.name.first} ${fetched.name.last}`,
                email: fetched.email,
                address: `${fetched.location.street.number} ${fetched.location.street.name}, ${fetched.location.city}, ${fetched.location.country}`,
                image: fetched.picture.large,
                description: fetched.login.uuid,
            };
            setUser(RandomUser);
        }
        catch {
            setError("Failed to fetch user. Please try again.");
        }
        finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        fetchRandomUser();
    }, []);

    const handleAppreciate = () => {
        setShowThanks(true);
        setTimeout(() => {
            setShowThanks(false)
        }, 2000);
    };

    return (
        <div className="flex felx-col items-center justify-center min-h-screen bg-gradient-to-br from-green-100 to-yellow-200 text-foreground px-4 gap-2">
            <h1 className="text-3xl font-bold mb-3">Random User Generator</h1>
            <p className="text-muted-foreground mb-2 text-center">
                Click the button below to meet a new random user.
            </p>
            <Button onClick={fetchRandomUser} className="mb-4">
                Fetch New User
            </Button>

            {loading && (
                <div className="flex items-center gap-2">
                    <Spinner/>
                    <span>Loading....</span>
                </div>
            )}
            {error && <p className="text-red-500 mt-2">{error}</p>}

            {user && !loading && (
                <Card className="border-0 shadow-xl rounded-xl overflow-hidden max-w-sm relative">
                    <CardHeader className="h-32 bg-[#55efc4] relative">
                        <Image
                            src={user.image}
                            alt={user.name}
                            width={80}
                            height={80}
                            className="rounded-full border-4 border-white absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-1/2"
                        />
                    </CardHeader>

                    <CardContent className="p-6 pt-12 text-center">
                        <CardTitle className="text-xl font-semibold flex items-center justify-center">
                            <UserIcon className="mr-2"/> {user.name}
                        </CardTitle>

                        <CardDescription className="flex itesm-center justify-center text-muted-foreground mt-1">
                            <MailIcon className="mr-2"/> {user.email}
                        </CardDescription>

                        <p className="text-sm text-muted-foreground mt-2 flex items-center justify-center">
                            <MapPinIcon className="mr-2"/> {user.address}
                        </p>

                        <p className="text-sm text-muted-foreground mt-2 flex items-center justify-center">
                            <InfoIcon className="mr-2"/> {user.description}
                        </p>

                        <Button variant="outline" className="mt-4" onClick={handleAppreciate}>
                            Appreciate
                        </Button>
                    </CardContent>

                    <CSSTransition
                        in={showThanks}
                        timeout={300}
                        classNames="fade"
                        unmountOnExit
                        nodeRef={nodeRef}    
                    >
                        <div ref={nodeRef} className="absolute top-0 left-0 w-full h-full flex items-center justify-center bg-white bg-opacity-80">
                            <h2 className="text-2xl font-bold text-black">Thank You</h2>
                        </div>
                    </CSSTransition>
                </Card>
            )}
        </div>
    );
}