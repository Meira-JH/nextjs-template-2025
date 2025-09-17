"use client";

import { Button } from "../../ui-shadcn/button";

export default function ExampleClientCounter() {
  return (
    <div>
      <p>Quantas curtidas nosso app merece?</p>
      <p>Curtidas: {0}</p>
      <div className="space-x-8">
        <Button>-</Button>
        <Button>+</Button>
      </div>
    </div>
  );
}
