export async function startViewTransition(action: () => void | Promise<void>) {
  const anyDocument = document as unknown as {
    startViewTransition?: (cb: () => Promise<void> | void) => { finished: Promise<void> }
  }

  if (typeof anyDocument.startViewTransition === 'function') {
    const transition = anyDocument.startViewTransition(async () => {
      await action()
    })
    await transition.finished
    return
  }

  await action()
}

