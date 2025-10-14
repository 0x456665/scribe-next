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
import { useAppDispatch } from "@/store/hooks";
import { logout } from "@/store/slices/authSlice";
import { useRouter } from "next/navigation";
import Link from "next/link";

const items = [
  {
    title: "Transcribe Audio",
    url: "/dashboard/transcribe",
    icon: Mic2,
  },
  {
    title: "Transciption History",
    url: "/dashboard/transcriptions",
    icon: NotebookIcon,
  },
];

export function SideBarComponent() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  
  function Logout() {
    dispatch(logout());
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
              <SidebarMenuItem key={item.title} className="flex items-center border-t border-purple-200 py-2">
                <SidebarMenuButton asChild className="hover:bg-gradient-to-r from-purple-600 to-blue-500 hover:text-white">
                  <Link href={item.url}>
                    <item.icon />
                    <span className="text-md">{item.title}</span>
                  </Link>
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
          © {new Date().getFullYear()} SteadCare AI Scribe. All rights reserved.
        </p>
      </SidebarFooter>
    </Sidebar>
  );
}