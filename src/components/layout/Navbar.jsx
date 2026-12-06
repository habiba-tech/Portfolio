import { Download, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks, sectionIds, site } from "@/data/site";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

import { Container } from "./Container";
import { Logo } from "./Logo";
import { ScrollProgress } from "./ScrollProgress";

function Navbar() {
  const activeId = useActiveSection(sectionIds);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b bg-background/80 backdrop-blur-xl">
      <Container className="flex h-18 items-center justify-between gap-4">
        <Logo />

        {/* Desktop navigation */}
        <NavigationMenu className="hidden md:flex" aria-label="Main">
          <NavigationMenuList className="gap-1">
            {navLinks.map(({ label, href, icon: Icon }) => (
              <NavigationMenuItem key={href}>
                <NavigationMenuLink
                  href={href}
                  active={activeId === href.slice(1)}
                  className={cn(
                    navigationMenuTriggerStyle(),
                    "gap-2 text-muted-foreground hover:text-foreground data-active:text-brand"
                  )}
                >
                  <Icon className="size-4" />
                  {label}
                </NavigationMenuLink>
              </NavigationMenuItem>
            ))}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-2">
          <Button
            size="lg"
            className="hidden px-4 md:inline-flex"
            nativeButton={false}
            render={
              <a href={site.resume.href} download={site.resume.fileName} />
            }
          >
            <Download />
            Resume
          </Button>

          {/* Mobile navigation */}
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon-lg"
                  className="md:hidden"
                  aria-label="Open menu"
                />
              }
            >
              <Menu />
            </SheetTrigger>

            <SheetContent side="right">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Navigate to a section of the portfolio.
                </SheetDescription>
              </SheetHeader>

              <nav className="flex flex-col gap-1 px-4" aria-label="Mobile">
                {navLinks.map(({ label, href, icon: Icon }) => (
                  <SheetClose
                    key={href}
                    nativeButton={false}
                    render={<a href={href} />}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                      activeId === href.slice(1) && "bg-muted/60 text-brand"
                    )}
                  >
                    <Icon className="size-4" />
                    {label}
                  </SheetClose>
                ))}
              </nav>

              <div className="mt-auto p-4">
                <Button
                  size="lg"
                  className="h-10 w-full"
                  nativeButton={false}
                  render={
                    <a href={site.resume.href} download={site.resume.fileName} />
                  }
                >
                  <Download />
                  Download Resume
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>

      <ScrollProgress />
    </header>
  );
}

export { Navbar };
