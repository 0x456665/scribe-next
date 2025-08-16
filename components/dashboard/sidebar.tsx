import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarGroup,
  SidebarMenuItem,
  SidebarMenu,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import Logo from "@/components/shared/Logo";
import { Mic2, NotebookIcon } from "lucide-react";
import { useUserStore } from "@/store/userStore";
import { useRouter } from "next/navigation";

const items = [
  {
    title: "Transcribe Audio",
    url: "/transcribe",
    icon: Mic2,
  },
  {
    title: "Transciption History",
    url: "/transcriptions",
    icon: NotebookIcon,
  },
];

export function SideBarComponent() {
  const router = useRouter();
    const userStore = useUserStore();
  function Logout() {
    userStore.setAccessToken("");
    userStore.setEmail("");
    router.push("/");
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu className="mt-5">
            {items.map((item) => (
              <SidebarMenuItem key={item.title} className="flex items-cente border-t border-purple-200 py-2">
                <SidebarMenuButton asChild className=" hover:bg-gradient-to-r from-purple-600 to-blue-500 hover:text-white">
                  <a href={item.url}>
                    <item.icon />
                    <span className="text-md">{item.title}</span>
                  </a>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton onClick={Logout}>LogOut</SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <p className="text-sm bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent font-medium">
          © {new Date().getFullYear()} TranscribeAI. All rights reserved.
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}
