"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { contactPage } from "@/content/pages";

/** Nothing is requested from Google until the visitor presses the button. */
export function LocationMap({ location }: { location: string }) {
  const [isShown, setIsShown] = useState(false);
  const { text, button, title } = contactPage.map;

  return (
    <div className="mt-4 grid aspect-4/3 place-items-center overflow-hidden rounded-panel bg-mist">
      {isShown ? (
        <iframe
          title={`${title} ${location}`}
          src={`https://www.google.com/maps?q=${encodeURIComponent(location)}&output=embed`}
          referrerPolicy="no-referrer"
          className="size-full"
        />
      ) : (
        <div className="p-5 text-center">
          <p className="max-w-[32ch]">{text}</p>
          <Button variant="outline" className="mt-4" onClick={() => setIsShown(true)}>
            <Icon name="pin" />
            {button}
          </Button>
        </div>
      )}
    </div>
  );
}
