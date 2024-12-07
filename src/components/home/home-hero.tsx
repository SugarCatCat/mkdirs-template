import { Icons } from "@/components/icons/icons";
import { buttonVariants } from "@/components/ui/button";
import { heroConfig } from "@/config/hero";
import { cn } from "@/lib/utils";
import Link from "next/link";
import HomeSearchBox from "./home-search-box";

import ShaderBackground from "./shader-background"; // 添加导入

export default function HomeHero() {
  const LabelIcon = Icons[heroConfig.label.icon];
  return (
    <div className="flex flex-col items-center justify-center relative">
      {/* 修改 ShaderBackground 容器的定位 */}
      <div className="absolute inset-0 w-full h-full">
        <ShaderBackground />
      </div>

      <div className="max-w-5xl flex flex-col items-center text-center gap-12 ">
        {/* maybe font-sourceSans is better */}
        <h1 className="max-w-5xl font-bold text-balance text-3xl sm:text-4xl md:text-5xl">
          {heroConfig.title.first}{" "}
          <span className="text-gradient_indigo-purple font-bold">
            {heroConfig.title.second}
          </span>
        </h1>

        <p
          className="max-w-4xl text-balance leading-normal text-muted-foreground sm:text-xl sm:leading-8"
          style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
        >
          {heroConfig.subtitle}
        </p>

        <Link
          href={heroConfig.label.href}
          target="_blank"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "px-4 rounded-full",
          )}
        >
          <span className="mr-2">✨</span>
          <span>
            {/* 第一段后面强制插入一个空格 {" "} */}
            {heroConfig.label.first}{" "}
            <span className="text-gradient_indigo-purple">
              {heroConfig.label.second}
            </span>
          </span>
          <LabelIcon className="size-4" />
        </Link>

        <div className="w-full">
          <HomeSearchBox urlPrefix="/" />
        </div>
      </div>
    </div>
  );
}
