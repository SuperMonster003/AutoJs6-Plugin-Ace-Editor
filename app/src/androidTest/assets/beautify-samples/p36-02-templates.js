// AutoJs6 feedback-680 P36: multi-line template literals stay exactly as written (indentation, ${} nesting).
function render(user, items) {
    const header = `
        <h1>${user.name}</h1>
          <p>  indented   text  </p>
    `;
    const list = `<ul>
${items.map((item) => `    <li class="${item.done ? "done" : "todo"}">${item.title}</li>`).join("\n")}
</ul>`;
    const nested = `outer ${`inner ${`innermost ${user.id}`} end`} done`;
    const raw = String.raw`
	tab-indented line\n
	    mixed	tabs and spaces
`;
    const sql = sqlTag`
        SELECT *
          FROM users
         WHERE id = ${user.id}
           AND name = ${ user.name }
    `;
    return header + list + nested + raw + sql;
}
function sqlTag(strings, ...values) {
    return strings.raw.join("?") + values.length;
}
if (true) {
        const message = `line one
    line two with ${ 1 + 2 } spaces inside the braces
            line three`;
    console.log(render({ name: "A", id: 1 }, [{ title: "x", done: true }]), message);
}
