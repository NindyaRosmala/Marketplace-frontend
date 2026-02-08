"use client";

import { Card } from "@/components/UI/Card";
import { CardContent } from "@/components/UI/Card";
import { CardHeader } from "@/components/UI/Card";
import { CardTitle } from "@/components/UI/Card";
import { CardDescription } from "@/components/UI/Card";

const members = [
    { name: "SATRIA FALIH RACHMADIKA", nim: "2802544942", major: "Computer Science" },
    { name: "NINDYA ROSMALA", nim: "2802557711", major: "Computer Science" },
    { name: "BRYAND", nim: "2802549975", major: "Computer Science" },
    { name: "NUR ARYA WIJAYA", nim: "2802514201", major: "Computer Science" },
    { name: "EVELYN ONG", nim: "2802526694", major: "Computer Science" },
];

export default function ContactCenterPage() {
    return (
        <div className="min-h-screen bg-gray-50 p-8">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
            Anggota Kelompok
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {members.map((member) => (
            <Card
                key={member.nim}
                className="flex flex-col h-60 border border-gray-200 shadow-md hover:shadow-lg transition-shadow rounded-xl bg-white overflow-hidden"
            >
                {/* Header / Bisa ditambahkan avatar */}
                <CardHeader className="bg-blue-100 p-4">
                <CardTitle className="text-lg font-semibold text-gray-900">
                    {member.name}
                </CardTitle>
                </CardHeader>

                {/* Konten */}
                <CardContent className="flex-1 flex flex-col justify-center p-4 space-y-2">
                <p>
                    <span className="font-semibold">NIM:</span> {member.nim}
                </p>
                <p>
                    <span className="font-semibold">Jurusan:</span> {member.major}
                </p>
                </CardContent>

            </Card>
            ))}
        </div>
        </div>
    );
    }
