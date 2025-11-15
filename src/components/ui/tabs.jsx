"use client";
import * as React from "react";
import * as TabsPrimitive from "@radix-ui/react-tabs";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";

const tabsVariants = cva("", {
  variants: {
    variant: {
      default: "",
      underline: "",
      pill: "",
      rounded: "",
      folder: "",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const tabsListVariants = cva(
  "inline-flex items-center justify-center text-muted-foreground w-full border-b border-border",
  {
    variants: {
      variant: {
        default: "text-underline p-1 rounded-md",
        underline: "bg-transparent p-0 gap-6 border-b border-border",
        pill: "bg-transparent p-0 gap-0.5",
        rounded: "bg-muted p-2 rounded-full",
        folder: "space-x-1 border-b",
      },
    },
  }
);

const tabsTriggerVariants = cva(
  "relative inline-flex items-center justify-center whitespace-nowrap px-4 py-2 text-sm font-medium transition-all focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "rounded-sm data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=inactive]:hover:bg-primary/5",
        underline: `
          text-muted-foreground 
          data-[state=active]:text-foreground 
          data-[state=inactive]:hover:text-foreground
          after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-primary 
          after:transition-all after:duration-300
          data-[state=active]:after:w-full
        `,
        pill: `
          data-[state=active]:bg-primary 
          data-[state=inactive]:bg-muted 
          data-[state=active]:text-primary-foreground
          first:rounded-l-full last:rounded-r-full
        `,
        rounded:
          "rounded-full data-[state=active]:bg-primary data-[state=inactive]:hover:bg-primary/5 data-[state=active]:text-primary-foreground",
        folder:
          "h-9 px-3 rounded-t-lg -mb-[2px] transition-all border border-transparent data-[state=inactive]:hover:bg-muted data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:border-border data-[state=active]:border-b-transparent",
      },
    },
  }
);

const TabsContext = React.createContext({ variant: "default" });

const Tabs = React.forwardRef(({ className, variant = "default", ...props }, ref) => (
  <TabsContext.Provider value={{ variant }}>
    <TabsPrimitive.Root
      ref={ref}
      className={cn(tabsVariants({ variant, className }))}
      {...props}
    />
  </TabsContext.Provider>
));
Tabs.displayName = TabsPrimitive.Root.displayName;

const TabsList = React.forwardRef(({ className, ...props }, ref) => {
  const { variant } = React.useContext(TabsContext);
  return (
    <TabsPrimitive.List
      ref={ref}
      className={cn(tabsListVariants({ variant }), className)}
      {...props}
    />
  );
});
TabsList.displayName = TabsPrimitive.List.displayName;

const TabsTrigger = React.forwardRef(({ className, ...props }, ref) => {
  const { variant } = React.useContext(TabsContext);
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(tabsTriggerVariants({ variant }), className)}
      {...props}
    />
  );
});
TabsTrigger.displayName = TabsPrimitive.Trigger.displayName;

const TabsContent = React.forwardRef(({ className, ...props }, ref) => (
  <TabsPrimitive.Content
    ref={ref}
    className={cn(
      "mt-3 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
      className
    )}
    {...props}
  />
));
TabsContent.displayName = TabsPrimitive.Content.displayName;

export { Tabs, TabsList, TabsTrigger, TabsContent };
