import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"

import { Button } from "@/components/ui/button"

export default function Dropdown() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <img src="/public/assets/menu-right-alt.svg" alt="" />
            </DropdownMenuTrigger>

            <DropdownMenuContent className="w-50 mt-6" align="end">


                <DropdownMenuSeparator />

                <DropdownMenuItem>
                    <img src="/public/assets/home-roof.svg" alt="" />
                    Agency Dashboard
                </DropdownMenuItem>

                <DropdownMenuItem>
                    <img src="/public/assets/money-bills.svg" alt="" />
                    Payment Settings
                </DropdownMenuItem>

                <DropdownMenuItem>
                    <img src="/public/assets/box.svg" alt="" />
                    Orders
                </DropdownMenuItem>

                <DropdownMenuItem>
                    <img src="/public/assets/chats-text.svg" alt="" />
                    Messages
                </DropdownMenuItem>

                <DropdownMenuItem>
                    <img src="/public/assets/settings.svg" alt="" />
                    Settings
                </DropdownMenuItem>


                <DropdownMenuSeparator />

                <DropdownMenuItem className="text-red-500 focus:text-red-500">
                    <img src="/public/assets/log-out.svg" alt="" />
                    Logout
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}