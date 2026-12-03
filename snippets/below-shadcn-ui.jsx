export function SignupForm({ ...props }) {
  return (
    <Card {...props}>
      {/* ... the heading, the form and its layout ... */}
      <FieldLabel htmlFor="name">Full Name</FieldLabel>
      <Input id="name" type="text" placeholder="John Doe" required />
      {/* ... email, password and the buttons ... */}
    </Card>
  )
}
