import { notFound } from "next/navigation";
import { COFFEE_MACHINES } from "@/data/coffeeData";
import MachineDetailClient from "./MachineDetailClient";
import type { Metadata } from "next";

interface PageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return COFFEE_MACHINES.map((machine) => ({
    id: machine.id,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const machine = COFFEE_MACHINES.find((m) => m.id === id);

  if (!machine) {
    return {
      title: "ماكينة غير موجودة | Coffee",
    };
  }

  return {
    title: `${machine.arabicName} (${machine.brand}) | سعر وضمان رسمي - Coffee`,
    description: `مواصفات وسعر ${machine.arabicName} الأصلية من ${machine.brand}، قوة ضغط ${machine.pumpPressure} مع ضمان سنتين وتوصيل لكافة المحافظات وخيار الدفع Instapay.`,
    openGraph: {
      title: `${machine.arabicName} | متجر Coffee`,
      description: `وفر ${machine.originalPrice - machine.discountedPrice} ج.م على ${machine.arabicName} مع كود الخصم وضمان سنتين معتمد.`,
      images: [{ url: machine.image }],
    },
  };
}

export default async function MachinePage({ params }: PageProps) {
  const { id } = await params;
  const machine = COFFEE_MACHINES.find((m) => m.id === id);

  if (!machine) {
    notFound();
  }

  return <MachineDetailClient machine={machine} />;
}
