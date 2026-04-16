import { Component } from "@/components/ui/etheral-shadow";

const DemoOne = () => {
    return (
        <div className="flex w-full h-[600px] justify-center items-center rounded-3xl overflow-hidden border border-white/10 my-20">
            <Component
                color="rgba(30, 30, 35, 1)"
                animation={{ scale: 100, speed: 90 }}
                noise={{ opacity: 0.5, scale: 1.2 }}
                sizing="fill"
            />
        </div>
    );
};

export { DemoOne };
